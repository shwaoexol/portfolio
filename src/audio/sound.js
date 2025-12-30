import { Howl} from 'howler';
import bgMusic from '../assets/audio/bg.mp3'


export const backMusic = new Howl ({
    src: [bgMusic],
    loop: true,
    volume: 0.3,
    html5: true,
})