import { brandColor, initials } from '../utils.js';

export default function BrandAvatar({ name }) {
  return (
    <span className="avatar" style={{ background: brandColor(name) }} aria-hidden="true">
      {initials(name)}
    </span>
  );
}