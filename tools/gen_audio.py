"""Génère les voix de l'appli (voix neuronales Microsoft via edge-tts).
Usage : python3 tools/gen_audio.py   (après: node tools/phrases.js > tools/phrases.json)
Écrit www/audio/<clé>.mp3 et www/audio/index.json (liste des clés réussies)."""
import asyncio, json, os, sys
import edge_tts

VOICES = {'ar': os.environ.get('VOICE_AR', 'ar-SA-ZariyahNeural'),
          'fr': os.environ.get('VOICE_FR', 'fr-FR-DeniseNeural')}
RATE = {'ar': '-15%', 'fr': '-5%'}
OUT = os.path.join(os.path.dirname(__file__), '..', 'www', 'audio')

async def one(sem, p, ok):
    path = os.path.join(OUT, p['key'] + '.mp3')
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(p['text'], VOICES[p['lang']], rate=RATE[p['lang']]).save(path)
                if os.path.getsize(path) > 500:
                    ok.append(p['key']); return
            except Exception as e:
                print('retry', p['key'], p['text'], e, file=sys.stderr)
            await asyncio.sleep(1.5 * (attempt + 1))
    print('ECHEC', p['lang'], p['text'], file=sys.stderr)

async def main():
    os.makedirs(OUT, exist_ok=True)
    phrases = json.load(open(os.path.join(os.path.dirname(__file__), 'phrases.json'), encoding='utf-8'))
    ok, sem = [], asyncio.Semaphore(6)
    await asyncio.gather(*(one(sem, p, ok) for p in phrases))
    json.dump(sorted(ok), open(os.path.join(OUT, 'index.json'), 'w'))
    print(f'{len(ok)}/{len(phrases)} voix générées')
    if len(ok) < len(phrases) * 0.9:
        sys.exit('Trop d\'échecs de génération audio')

asyncio.run(main())
