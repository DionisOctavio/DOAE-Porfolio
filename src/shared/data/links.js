// Datos personales y enlaces: única fuente para todas las láminas y el juego.
export const PROFILE = {
  name: 'Octavio Álvarez',
  fullName: 'Dionis Octavio Álvarez Escorcia',
  role: 'Desarrollador Full-Stack',
  stackLine: '.NET · Vue.js · Java · AWS',
  location: 'Zaragoza, Aragón',
  photo: { src: 'img/perfil/perfil.webp', w: 800, h: 800 },
  github: 'https://github.com/DionisOctavio',
  linkedin: 'https://www.linkedin.com/in/dionis-octavio-%C3%A1lvarez-escorcia-a1041529a/',
  email: 'dionisoctavioalvarezescorcia@gmail.com',
  phone: '682 51 90 71',
  license: 'Carnet B',
  // CV publicado en la web (public/). Decisión de la autoría: se publica tal cual.
  cv: 'Dionis-Octavio-CV.pdf',
};

const ME = 'https://www.linkedin.com/posts/dionis-octavio-%C3%A1lvarez-escorcia-a1041529a_';
const AHA = 'https://www.linkedin.com/posts/alberto-hern%C3%A1ndez-akkari-93bba2201_';

// Publicaciones de LinkedIn de cada evento
export const POSTS = {
  gameday: `${ME}awsgameday2025-aws-cloud-activity-7411414861521436672-sXEj`,
  nasa: `${ME}nasaspaceapps-spaceappszaragoza-hackathon-activity-7393671409689870336-AFXK`,
  mobility: `${ME}mobilityhackathon-zaragoza-innovaciaejn-activity-7377429683019116544-MaOg`,
  outlaw: `${ME}outlawgrub-proyectofinal-dam-activity-7332712263621021697-7sg6`,
  awsJam: `${ME}awsjam-cloudcomputing-nttdata-activity-7333898853433110528-wbvq`,
  ntt: `${AHA}nttstudioscloudedition-sanvalerotrainingdays-activity-7313956488127877120-WtKr`,
  dxc: `${AHA}sanvalerotrainingdays-hackathon-rds-activity-7298728596611764224-74ye`,
  hiberus: `${AHA}sanvalerotrainingdays-hackatonmispelaedculasfavoritasdisney-activity-7293934602853769216-aIj3`,
  gft: `${AHA}sanvalerotrainingdays-sanvalerotrainingdays-activity-7291402576166580226-ljY1`,
};
