import React from "react";
import { Composition, Still } from "remotion";
import { CastSheet, MoodSheet, PlacesSheet, Thumbnail } from "./Kit";
import { ep01 } from "./episodes/ep01-first-job";
import { FPS, HEIGHT, timeline, WIDTH } from "./timing";
import { EpisodeVideo } from "./Video";
import { StyleDemo } from "./StyleDemo";
import { Short01, SHORT01_FRAMES } from "./shorts/Short01";
import { timeShort } from "./shorts/engine";
import { NICHE_SHORTS, NicheShort } from "./shorts/niche";
import { EP02, Ep02Video } from "./long/ep02";
import { EP03, Ep03Video } from "./long/ep03";
import { EP04, Ep04Video, S04_TRAP, TrapShort } from "./long/ep04";
import { CatchphrasePreview } from "./shorts/CatchphrasePreview";
import { LeoOptions } from "./LeoOptions";
import { Banner, ProfilePic, ThumbEp03, ThumbEp04, ThumbEp04B, ThumbEp04C, ThumbS04, ThumbA3, ThumbEp03B, ThumbEp03C, ThumbEp03D, ThumbEp03E, ThumbEp03F, ThumbEp03G, ThumbB1, ThumbC2, ThumbD1, ThumbD2, ThumbE1, ThumbE2, ThumbF1, ThumbF2, ThumbG1 } from "./Branding";
import { SeaLab } from "./long/SeaLab";
import { PACK2, Pack2Short } from "./shorts/pack2";
import { ABSURD, AbsurdShort } from "./shorts/absurd";
import { ABSURD2, Absurd2Short } from "./shorts/absurd2/shorts";
import { CoverH1, CoverH2, CoverH3, CoverH4, CoverH5, CoverH6, CoverH7, CoverH8 } from "./shorts/absurd2/covers";
import { RealStyleTest } from "./shorts/realstyle";
import { EP05, Ep05Video } from "./long/olympics";
import { ThumbEp05, ThumbEp05B, ThumbEp05C } from "./long/olympics-thumb";
import { CharTest, RexTest, WaterTest } from "./long/olympics-chartest";
import { Pack2Test } from "./shorts/absurd2/test";
import { HorseTest } from "./shorts/absurd2/horsetest";
import { FlatStyleTest } from "./shorts/flatstyle";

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
    <Composition id="Short01" component={Short01} durationInFrames={SHORT01_FRAMES} fps={FPS} width={1080} height={1920} />
    {NICHE_SHORTS.map((def) => (
      <Composition key={def.id} id={`Short-${def.id}`} component={NicheShort} durationInFrames={timeShort(def).total} fps={FPS} width={1080} height={1920} defaultProps={{ id: def.id }} />
    ))}
    <Composition id="LeoOptions" component={LeoOptions} durationInFrames={300} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="CatchphrasePreview" component={CatchphrasePreview} durationInFrames={300} fps={FPS} width={1080} height={1920} />
    <Composition id="Ep04" component={Ep04Video} durationInFrames={timeShort(EP04).total} fps={FPS} width={WIDTH} height={HEIGHT} />
    {PACK2.map((def) => (
      <Composition key={def.id} id={`Short-${def.id}`} component={Pack2Short} durationInFrames={timeShort(def).total} fps={FPS} width={1080} height={1920} defaultProps={{ id: def.id }} />
    ))}
    {ABSURD2.map((def) => (
      <Composition key={def.id} id={`Short-${def.id}`} component={Absurd2Short} durationInFrames={timeShort(def).total} fps={FPS} width={1080} height={1920} defaultProps={{ id: def.id }} />
    ))}
    {ABSURD.map((def) => (
      <Composition key={def.id} id={`Short-${def.id}`} component={AbsurdShort} durationInFrames={timeShort(def).total} fps={FPS} width={1080} height={1920} defaultProps={{ id: def.id }} />
    ))}
    <Composition id="FlatStyleTest" component={FlatStyleTest} durationInFrames={60} fps={FPS} width={1080} height={1920} />
    <Composition id="RealStyleTest" component={RealStyleTest} durationInFrames={60} fps={FPS} width={1080} height={1920} />
    <Composition id="Short-s04-trap" component={TrapShort} durationInFrames={timeShort(S04_TRAP).total} fps={FPS} width={1080} height={1920} />
    <Composition id="Ep05" component={Ep05Video} durationInFrames={timeShort(EP05).total} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Ep03" component={Ep03Video} durationInFrames={timeShort(EP03).total} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Ep02" component={Ep02Video} durationInFrames={timeShort(EP02).total} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="SeaLab" component={SeaLab} durationInFrames={300} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ tide: 1, enter: 0.5 }} />
    <Still id="ProfilePic" component={ProfilePic} width={800} height={800} />
    <Still id="Banner" component={Banner} width={2560} height={1440} />
    <Still id="ThumbEp03" component={ThumbEp03} width={1280} height={720} />
    <Still id="ThumbEp03B" component={ThumbEp03B} width={1280} height={720} />
    <Still id="ThumbEp03C" component={ThumbEp03C} width={1280} height={720} />
    <Still id="ThumbEp03D" component={ThumbEp03D} width={1280} height={720} />
    <Still id="ThumbEp03E" component={ThumbEp03E} width={1280} height={720} />
    <Still id="ThumbEp03F" component={ThumbEp03F} width={1280} height={720} />
    <Still id="ThumbEp03G" component={ThumbEp03G} width={1280} height={720} />
    <Still id="ThumbEp04" component={ThumbEp04} width={1280} height={720} />
    <Still id="ThumbEp05" component={ThumbEp05} width={1280} height={720} />
    <Still id="CoverH1" component={CoverH1} width={1080} height={1920} />
    <Still id="CoverH2" component={CoverH2} width={1080} height={1920} />
    <Still id="CoverH3" component={CoverH3} width={1080} height={1920} />
    <Still id="CoverH4" component={CoverH4} width={1080} height={1920} />
    <Still id="CoverH5" component={CoverH5} width={1080} height={1920} />
    <Still id="CoverH6" component={CoverH6} width={1080} height={1920} />
    <Still id="CoverH7" component={CoverH7} width={1080} height={1920} />
    <Still id="CoverH8" component={CoverH8} width={1080} height={1920} />
    <Still id="ThumbEp05B" component={ThumbEp05B} width={1280} height={720} />
    <Still id="ThumbEp05C" component={ThumbEp05C} width={1280} height={720} />
    <Composition id="CharTest" component={CharTest} durationInFrames={120} fps={FPS} width={1920} height={1080} />
    <Composition id="HorseTest" component={HorseTest} durationInFrames={120} fps={FPS} width={1920} height={1080} />
    <Composition id="Pack2Test" component={Pack2Test} durationInFrames={120} fps={FPS} width={1920} height={1080} />
    <Composition id="RexTest" component={RexTest} durationInFrames={200} fps={FPS} width={1920} height={1080} />
    <Composition id="WaterTest" component={WaterTest} durationInFrames={120} fps={FPS} width={1920} height={1080} />
    <Still id="ThumbEp04B" component={ThumbEp04B} width={1280} height={720} />
    <Still id="ThumbEp04C" component={ThumbEp04C} width={1280} height={720} />
    <Still id="ThumbS04" component={ThumbS04} width={1080} height={1920} />
    <Still id="ThumbA3" component={ThumbA3} width={1080} height={1920} />
    <Still id="ThumbB1" component={ThumbB1} width={1080} height={1920} />
    <Composition id="ThumbC2" component={ThumbC2} durationInFrames={120} fps={FPS} width={1080} height={1920} />
    <Composition id="ThumbD1" component={ThumbD1} durationInFrames={120} fps={FPS} width={1080} height={1920} />
    <Still id="ThumbD2" component={ThumbD2} width={1080} height={1920} />
    <Still id="ThumbE1" component={ThumbE1} width={1080} height={1920} />
    <Still id="ThumbE2" component={ThumbE2} width={1080} height={1920} />
    <Still id="ThumbF1" component={ThumbF1} width={1080} height={1920} />
    <Composition id="ThumbG1" component={ThumbG1} durationInFrames={120} fps={FPS} width={1080} height={1920} />
    <Composition id="ThumbF2" component={ThumbF2} durationInFrames={120} fps={FPS} width={1080} height={1920} />
    <Still id="KitCast" component={CastSheet} width={WIDTH} height={HEIGHT} />
    <Still id="KitMoods" component={MoodSheet} width={WIDTH} height={HEIGHT} />
    <Still id="KitPlaces" component={PlacesSheet} width={WIDTH} height={HEIGHT} />
    <Still id="ThumbEp01" component={Thumbnail} width={1280} height={720} />
  </>
);
