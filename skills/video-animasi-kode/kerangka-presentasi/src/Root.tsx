import React from 'react';
import { Composition } from 'remotion';
import { BUTIR, DAFTAR, Film, LAMA_FILM, Satu } from './Film';
import { FPS, waktu } from './dasar';
const u = { fps: FPS, width: 1920, height: 1080 };
export const Root: React.FC = () => (
  <>
    <Composition id="Film" component={Film} durationInFrames={LAMA_FILM} {...u} calculateMetadata={() => ({ props: { butir: BUTIR } })} />
    {DAFTAR.map(n => <Composition key={n.id} id={'adegan-' + n.id} component={Satu} defaultProps={{ id: n.id, babak: n.babak ?? '' }} durationInFrames={waktu(n.id).bingkai} {...u} />)}
  </>
);
