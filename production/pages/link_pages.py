import re
R = '/home/user/he-site/'
FOOT = [('<a href="#opportunities" data-soon="opps" data-en="Opportunities">', '<a href="opportunities.html" data-en="Opportunities">'),
        ('<a href="#safe-space" data-soon="safe" data-en="Safe space">', '<a href="safe-space.html" data-en="Safe space">')]
def patch(name, pairs):
    p = R + name; s = open(p, encoding='utf-8').read(); o = s
    for a, b in pairs:
        if a not in s: print('  MISSING in', name, ':', a[:70])
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s); print(name, 'changed' if s != o else 'unchanged')

# Community cards + footer
patch('community.html', FOOT + [
  ('<a class="cd-cta" href="#opportunities" data-soon="opps">', '<a class="cd-cta" href="opportunities.html">'),
  ('<a class="cd-cta" href="index.html#events">', '<a class="cd-cta" href="events.html">'),
  ('<a class="cd-cta" href="#safe-space" data-soon="safe">', '<a class="cd-cta" href="safe-space.html">')])
# Home explore cards, "All events" link, footer
patch('index.html', FOOT + [
  ('<a class="card space" href="#safe-space" data-soon="safe">', '<a class="card space" href="safe-space.html">'),
  ('<a class="card space" href="#opportunities" data-soon="opps">', '<a class="card space" href="opportunities.html">'),
  ('<a class="link" href="#all-events" data-soon="events">', '<a class="link" href="events.html">')])
patch('about.html', FOOT)
# New pages: footer
for n in ['opportunities.html', 'events.html', 'safe-space.html']:
    patch(n, FOOT + [('<li><a href="index.html#events" data-en="Events">', '<li><a href="events.html" data-en="Events">')])
