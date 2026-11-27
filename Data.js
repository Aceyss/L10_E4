// Data.js - the list of skills. Every screen imports this.
const datasource = [
  {
    data: [
      { key: 'Serve', desc: 'Starts every rally. Hit the ball over the net from behind the end line.', image: require('./Image/serve.png') },
      { key: 'Jump Serve', desc: 'A powerful serve hit in mid-air, like a spike from the back line.', image: require('./Image/jumpserve.jpg') },
      { key: 'Spike', desc: 'Jump and smash the ball down into the other court. The main way to score.', image: require('./Image/spike.jpg') },
    ],
    title: 'Attack',
    icon: 'volleyball',
    bgColor: '#E63946',
  },
  {
    data: [
      { key: 'Block', desc: "Jump at the net with arms up to stop the other team's spike.", image: require('./Image/block.png') },
      { key: 'Dig', desc: 'Save a hard-hit ball just before it touches the floor.', image: require('./Image/dig.jpg') },
    ],
    title: 'Defence',
    icon: 'shield-half-full',
    bgColor: '#1D3557',
  },
];

export { datasource };
