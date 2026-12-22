/*
EDIT YOUR PORTFOLIO HERE.
- image: path to an image inside assets/images/
- gallery: extra image paths shown in the project detail
- model: optional .glb/.gltf path inside assets/models/
- Leave image/model as "" until you add your own files.
*/
window.PORTFOLIO_PROJECTS = [
  {
    id:"urban-balcony", group:"spatial", index:"SPATIAL ENVIRONMENT / 01",
    title:"Urban Balcony", category:"Environment / Residential",
    description:"A residential space study shaped by greenery, daylight and everyday atmosphere.",
    image:"assets/images/images/balcony.png", gallery:["assets/images/images/balcony.png"], model:"",
    meta:["Spatial environment / Residential"],
    sections:[]
  },
  {
    id:"window-coast", group:"spatial", index:"SPATIAL ENVIRONMENT / 02",
    title:"Window to the Coast", category:"Environment / Interior",
    description:"Somewhere between the sea and the sky, I found my shade of blue.",
    image:"assets/images/images/sea.png", gallery:["assets/images/images/sea.png"], model:"",
    meta:["Spatial environment / Interior"],
    sections:[]
  },
  {
    id:"interior-light", group:"spatial", index:"SPATIAL ENVIRONMENT / 03",
    title:"Interior / Light Study", category:"Environment / Interior",
    description:"I still can't forget the moment I was sitting in the movie theater, hearing Reze say those words. Something about that scene, the music, and the way everything suddenly felt so quiet left me with this strange, bittersweet feeling that I couldn't really put into words.",
    image:"assets/images/images/csmscene.png", gallery:["assets/images/images/csmscene.png"], model:"",
    processMedia:[
      {heading:"INSPIRATION / MOOD", caption:"A scene, a song, and the feeling I wanted to carry into the space.", type:"video", src:"assets/videos/reze.mp4", filename:"assets/videos/reze.mp4"}
    ],
    meta:["Spatial environment / Light & atmosphere"],
    sections:[]
  },
  {
    id:"moonprism", group:"experiment", index:"3D VISUAL EXPERIMENT / 01",
    title:"Moonprism", category:"3D / Sculptural typography",
    description:"A sculptural 3D experiment exploring ribbon forms, typography and a monochromatic visual language.",
    image:"assets/images/images/moon.png", gallery:["assets/images/images/moon.png"], model:"",
    processMedia:[
      {heading:"RIBBON / VIEWPORT", caption:"", type:"image", src:"assets/images/images/ribbon.png", filename:"assets/images/images/ribbon.png"},
      {heading:"MOONPRISM / ANIMATION", caption:"", type:"video", src:"assets/videos/moonanim.mp4", filename:"assets/videos/moonanim.mp4"}
    ],
    meta:["3D visual experiment / Form study"],
    sections:[]
  },
  {
    id:"melt", group:"experiment", index:"3D VISUAL EXPERIMENT / 02",
    title:"Ice Melted", category:"3D / Geometry Nodes / Motion study",
    description:"This was my first time working with Geometry Nodes, and I learned so many new things throughout the process.",
    image:"assets/images/images/ice.png", gallery:["assets/images/images/ice.png"], model:"",
    meta:["3D motion study / Procedural animation"],
    processMedia:[
      {heading:"VIEWPORT ANIMATION", caption:"", type:"video", src:"assets/videos/icemelted.mp4", filename:"assets/images/videos/melt-viewport.mp4"},
      {heading:"FINAL ANIMATION", caption:"", type:"video", src:"assets/videos/hihi.mp4", filename:"assets/images/videos/melt-final.mp4"}
    ],
    sections:[]
  },
  {
  id:"turntable",
  group:"experiment",
  index:"3D VISUAL EXPERIMENT / 03",
  title:"CD Player / Music Object",
  category:"3D / Object composition",
  description:"I started this piece after listening to “Act” by APRO. It became the first project I approached as a serious 3D study - turning a moment of music into an object.",
  image:"assets/images/images/cd_player_images.png",
  gallery:["assets/images/images/cd_player_images.png"],
  model:"",
  meta:["3D visual experiment / Personal project"],
  processMedia:[
    {
      heading:"FINAL ANIMATION",
      caption:"",
      type:"video",
      src:"assets/videos/cdplayer.mp4"
    }
  ],
  sections:[]
}
];
