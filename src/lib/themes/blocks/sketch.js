import musicIcon from './high-contrast-media/extensions/musicIcon.svg';
import penIcon from './high-contrast-media/extensions/penIcon.svg';
import text2speechIcon from './high-contrast-media/extensions/text2speechIcon.svg';
import translateIcon from './high-contrast-media/extensions/translateIcon.svg';
import videoSensingIcon from './high-contrast-media/extensions/videoSensingIcon.svg';
import {hex2rgb, rgb2hex, hex2hsl, hsl2hex} from '../../tw-color-utils';

const blockColors = {};

const extensions = {
    music: {
        blockIconURI: musicIcon
    },
    pen: {
        blockIconURI: penIcon
    },
    text2speech: {
        blockIconURI: text2speechIcon
    },
    translate: {
        blockIconURI: translateIcon
    },
    videoSensing: {
        blockIconURI: videoSensingIcon
    }
};

const colourModifier = function(colour, textColour) {
  const contrast = (c, amt) => {
    const hsl = hex2hsl(c);
    hsl[2] /= amt;

    // stupid thing that makes pink colors not bad
    hsl[1] /= (1 - Math.max(30 - Math.abs(330 - hsl[0]), 0) / 30) * (amt - 1) * 2 + 1;

    return hsl2hex(hsl);
  };
  const lighten = (c, amt) => {
    const rgb = hex2rgb(c);
    return rgb2hex([
      Math.round(rgb[0] * (1 - amt) + 255 * amt),
      Math.round(rgb[1] * (1 - amt) + 255 * amt),
      Math.round(rgb[2] * (1 - amt) + 255 * amt)
    ]);
  };

  return [
    lighten(colour, 0.95),
    lighten(colour, 0.8),
    colour,
    lighten(colour, 0.5),
    colour
  ];
}

export {
    blockColors,
    extensions,
    colourModifier
};
