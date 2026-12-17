const fs=require('fs'),path=require('path');
const root=__dirname;
const manifest=JSON.parse(fs.readFileSync(path.join(root,'public/photos/manifest.json'),'utf8').replace(/^\uFEFF/,''));
const captions=[
 ['Rain on the Road','Street','A city road seen through a rain-darkened window, framed by the glass.'],
 ['Night Transit','Street','Light streaks across wet glass during a journey after dark.'],
 ['Sun Through the Clouds','Nature','A bright sun finds a gap in heavy, textured clouds.'],
 ['Warkari','People','A seated musician plays in front of an intricately carved temple.'],
 ['Quiet Lane','Street','A narrow neighbourhood road leads past palms and low buildings.'],
 ['Platform Lights','Street','A railway platform draws the eye along its yellow edge and overhead lights.'],
 ['Boats Along the Shore','Nature','Colourful fishing boats fill the shoreline under a broad sky.'],
 ['Maravanthe Beach','Nature','White surf rolls onto sand beneath a vivid blue sky.'],
 ['Maravanthe Waterside','Nature','Clouds stretch over the quiet waters at Maravanthe.'],
 ['Temple at Sundown','Architecture','Warm evening light meets the silhouette of a temple courtyard.'],
 ['Udupi Sri Krishna Temple','Architecture','Evening light falls across Sri Krishna Temple in Udupi.'],
 ['A Road After Dark','Street','Streetlights pick out a quiet road against the night.'],
 ['Window Glow','Street','A single warm window stands out against the dark building.'],
 ['Red in the Dark','Nature','A red flower emerges from a deep black background.'],
 ['Palm Against Blue','Nature','A palm crown reaches into a clear, bright blue sky.'],
 ['Market After Hours','Street','An illuminated market stall reveals layers of goods in the dark.'],
 ['A Gallery of Faces','Architecture','Framed portraits line the wall of a monochrome gallery interior.'],
 ['A Single Flame','Nature','A small flame rises from its lamp against a softly blurred background.'],
 ['The Castle in Monochrome','Architecture','Stone towers stand beneath a textured monochrome sky.'],
 ['Carved Guardians','Architecture','Sculpted figures and ornament crowd the upper levels of a temple.'],
 ['Temple Facade','Architecture','A richly detailed temple front becomes a study of repeating stone forms.'],
 ['Petals in Monochrome','Nature','Soft petals gather into a delicate black-and-white floral study.'],
 ['Market Bananas','Street','A hanging bunch of bananas becomes a study of shape and texture.'],
 ['A Moment of Rest','People','Two people sit beneath trees, caught in a quiet everyday moment.'],
 ['Light Through Leaves','Nature','Sunlight shines through foliage, tracing bright edges around the leaves.'],
 ['Sacred Detail','Architecture','A hanging ornament and garlands stand out against a softly focused setting.'],
 ['Palm in Monochrome','Nature','A lone palm rises into the clouds in a black-and-white study.'],
 ['Blossoms on a Branch','Nature','A delicate line of flowers crosses a dark, soft background.'],
 ['Boats in Monochrome','Nature','Fishing boats and the shoreline form layered tones in black and white.'],
 ['Monochrome Surf','Nature','Waves meet the beach beneath an expansive grey sky.'],
 ['Temple Tank Reflections','Architecture','Still water mirrors the buildings surrounding a temple tank.'],
 ['Through the Stone Columns','Architecture','A close stone column frames a view into a heritage courtyard.'],
 ['Sculpture in Stone','Architecture','A carved figure reveals the fine texture of weathered temple stone.'],
 ['Shrine Detail','Architecture','A devotional carving sits within the stone frame of a shrine.'],
 ['The Inner Shrine','Architecture','A dark, richly carved shrine closes the monochrome series.']
];
const photos=manifest.map((p,i)=>({...p,title:captions[i][0],category:captions[i][1],caption:captions[i][2]}));
fs.writeFileSync(path.join(root,'photos.js'),'window.POCKET_PHOTOS='+JSON.stringify(photos)+';');
