import React from "react";
import { Composition, Still } from "remotion";
import { CastSheet, MoodSheet, PlacesSheet, Thumbnail } from "./Kit";
import { ep01 } from "./episodes/ep01-first-job";
import { FPS, HEIGHT, timeline, WIDTH } from "./timing";
import { EpisodeVideo } from "./Video";
import { StyleDemo } from "./StyleDemo";

const episodes = [ep01];

export const Root: React.FC = () => (
  <>
    {episodes.map((ep) => (
      <Composition
        key={ep.id}
        id={ep.id}
        component={EpisodeVideo}
        durationInFrames={timeline(ep).total}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ episode: ep }}
      />
    ))}
    {[1, 2, 3, 4, 5].map((v) => (
      <Composition key={v} id={`Style${v}`} component={StyleDemo} durationInFrames={300} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ variant: v }} />
    ))}
    <Still id="KitCast" component={CastSheet} width={WIDTH} height={HEIGHT} />
    <Still id="KitMoods" component={MoodSheet} width={WIDTH} height={HEIGHT} />
    <Still id="KitPlaces" component={PlacesSheet} width={WIDTH} height={HEIGHT} />
    <Still id="ThumbEp01" component={Thumbnail} width={1280} height={720} />
  </>
);
