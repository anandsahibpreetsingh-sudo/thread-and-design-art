import { ARTISAN_FILM } from "./catalog";

// Loads nothing but the still image until someone presses play.
export default function ArtisanFilm({ caption }) {
  return (
    <figure className="film">
      <video controls playsInline preload="none" poster={ARTISAN_FILM.poster} width="640" height="352" aria-label={ARTISAN_FILM.label}>
        <source src={ARTISAN_FILM.src} type="video/mp4" />
      </video>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
