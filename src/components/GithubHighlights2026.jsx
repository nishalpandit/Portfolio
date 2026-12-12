import { portfolio2026 as data } from "../data/portfolio2026";
import { dateLabel } from "./Projects2026";
const { github } = data;
const counts = Object.fromEntries(
  github.activeDays.split(",").map((pair) => pair.split(":")),
);
function relative(date) {
  const minutes = Math.max(
    0,
    Math.floor((Date.now() - Date.parse(date)) / 60000),
  );
  if (minutes < 60) return minutes + "m ago";
  if (minutes < 1440) return Math.floor(minutes / 60) + "h ago";
  return Math.floor(minutes / 1440) + "d ago";
}
function Calendar() {
  const days = Array.from({ length: 371 }, (_, i) =>
    new Date(Date.UTC(2025, 11, 28 + i)).toISOString().slice(0, 10),
  );
  return (
    <div className="panel">
      <small className="kicker">CONTRIBUTION ACTIVITY</small>
      <h3>{github.totalContributions} contributions</h3>
      <div
        className="calendar"
        role="img"
        aria-label={
          "2026 GitHub contribution calendar through " + github.snapshotDate
        }
      >
        {days.map((d) => (
          <i
            key={d}
            title={d + " · " + (counts[d] || 0) + " contributions"}
            style={{
              visibility: d.startsWith("2026") ? "visible" : "hidden",
              background: !counts[d]
                ? "#202632"
                : counts[d] < 4
                  ? "#494586"
                  : counts[d] < 10
                    ? "#7874dd"
                    : "#a4a0ff",
            }}
          />
        ))}
      </div>
      <small>GitHub snapshot · {dateLabel(github.snapshotDate)}</small>
    </div>
  );
}
export default function GithubHighlights2026({ repos, commits, source }) {
  const languages = Object.entries(
    repos.reduce((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const pushed = repos.filter(
    (r) =>
      r.pushed_at?.startsWith("2026") &&
      Date.now() - Date.parse(r.pushed_at) < 30 * 86400000,
  ).length;
  return (
    <section id="activity">
      <small className="kicker">GITHUB / 2026</small>
      <h2>
        Engineering activity<span>.</span>
      </h2>
      <div className="columns">
        <div className="panel">
          <div className="panel-head">
            <h3>Commit feed</h3>
            <small>{source.toUpperCase()}</small>
          </div>
          {commits.slice(0, 5).map((c) => (
            <a className="commit" key={c.sha} href={c.url}>
              <code>{c.sha.slice(0, 7)}</code>
              <div>
                <strong>{c.repo.split("/").pop()}</strong>
                <p>{c.message}</p>
              </div>
              <time dateTime={c.date} title={dateLabel(c.date)}>
                {relative(c.date)}
              </time>
            </a>
          ))}
        </div>
        <div className="activity-side">
          <Calendar />
          <div className="stats">
            <div>
              <strong>{repos.length}</strong>
              <small>Public repos created</small>
            </div>
            <div>
              <strong>{pushed}</strong>
              <small>Repos pushed · 30d</small>
            </div>
          </div>
          <div className="panel">
            <small>PRIMARY REPOSITORY LANGUAGES</small>
            <p>
              {languages.map(([lang, n]) => lang + " (" + n + ")").join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
