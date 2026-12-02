#!/usr/bin/env python3
"""Check generated pages/assets, including project-site prefixes and fragments."""
import argparse
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        for name in ('href', 'src', 'poster'):
            if attrs.get(name):
                self.links.append(attrs[name])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--public-dir', default='public')
    parser.add_argument('--base-url', required=True)
    args = parser.parse_args()
    root = Path(args.public_dir).resolve()
    base = args.base_url.rstrip('/') + '/'
    origin = urlsplit(base)
    prefix = origin.path
    documents = {p: Document(p) for p in root.rglob('*.html')}
    errors = []
    checked = 0

    def check(source, ref):
        nonlocal checked
        relative = source.relative_to(root).as_posix()
        page_url = urljoin(base, relative.removesuffix('index.html'))
        url = urlsplit(urljoin(page_url, ref))
        if url.scheme not in ('http', 'https') or url.netloc != origin.netloc:
            return
        checked += 1
        if not url.path.startswith(prefix):
            errors.append(f'{relative}: outside base path: {ref}')
            return
        target = root / unquote(url.path[len(prefix):])
        if target.is_dir():
            target /= 'index.html'
        if not target.is_file():
            errors.append(f'{relative}: missing file: {ref}')
        elif url.fragment and target in documents and unquote(url.fragment) not in documents[target].ids:
            errors.append(f'{relative}: missing fragment: {ref}')

    for path, doc in documents.items():
        for ref in doc.links:
            check(path, ref)
    for path in root.rglob('*.css'):
        for ref in re.findall(r'url\([\'\"]?([^\)\'\"]+)', path.read_text()):
            check(path, ref)
    if (root / 'CNAME').exists():
        errors.append('Unexpected CNAME: this deployment uses the GitHub project URL.')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'Checked {len(documents)} HTML pages and {checked} local references: OK')


if __name__ == '__main__':
    main()
