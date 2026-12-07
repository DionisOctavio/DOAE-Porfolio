import './timeline.css';
import { timelineHTML } from './templates.js';

export function mountTimeline(root) {
  root.innerHTML = timelineHTML();
}
