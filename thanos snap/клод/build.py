"""Собирает v-prah.html из src/template.html и assets. Запуск: python build.py"""
import base64, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MIME = {'.webp': 'image/webp', '.png': 'image/png'}
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()

page = (ROOT / 'src/template.html').read_text(encoding='utf-8')
page = re.sub(r'@@img:([\w.]+)@@', lambda m: f"data:{MIME[Path(m[1]).suffix]};base64,{b64(ROOT / 'assets/images' / m[1])}", page)
# s = щелчок, h = возвращение (одна фигура), l = возвращение (группа); каждый звук в своём теге
sounds = [f'{k}{i}' for k, n in (('s', 5), ('h', 3), ('l', 3)) for i in range(1, n + 1)]
page = page.replace('@@sounds@@', '\n'.join(f'<script>addSnd("{n}","{b64(ROOT / "assets/sounds" / (n + ".mp3"))}")</script>' for n in sounds))
(ROOT / 'v-prah.html').write_text(page, encoding='utf-8', newline='\n')
print('v-prah.html', len(page) // 1024, 'КБ')
