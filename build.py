from pathlib import Path
import base64
p=Path(__file__).parent.resolve()
html=(p/'index.html').read_text('utf-8-sig')
for f in ['score','rooms','seasons','engine','galaxy','muxers','export','player']:
    tag='<script src="'+f+'.js"></script>'
    assert html.count(tag)==1
    code=(p/(f+'.js')).read_text('utf-8-sig')
    assert '</script>' not in code.lower()
    html=html.replace(tag,'<script>\n'+code+'\n</script>')
audio='勾指起誓.mp3'
assert html.count('src="'+audio+'"')==1
html=html.replace('src="'+audio+'"','src="data:audio/mpeg;base64,'+base64.b64encode((p/audio).read_bytes()).decode()+'"')
(p.parent/'勾指起誓·朱墨流年v4.html').write_bytes(html.encode())

# The unbundled offline player loads local audio on demand.
(p/'制作').mkdir(exist_ok=True)
(p/'制作'/'sound.js').write_text('window.localAlbumAudio="data:audio/mpeg;base64,'+base64.b64encode((p/audio).read_bytes()).decode()+'"','utf8')
