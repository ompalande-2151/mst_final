import { useEffect, useState } from "react";
import moment from "moment";

export function VotingTimer({ votingEndTime }) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
    ended: false
  });

  useEffect(() => {
    if (!votingEndTime) return;

    const interval = setInterval(() => {
      const now = moment();
      const end = moment(votingEndTime);
      const diffInSeconds = end.diff(now, "seconds");

      if (diffInSeconds <= 0) {
        setTimeLeft((prev) => ({ ...prev, ended: true }));
        clearInterval(interval);
      } else {
        const duration = moment.duration(diffInSeconds, "seconds");
        const days = String(Math.floor(duration.asDays())).padStart(2, "0");
        const hours = String(duration.hours()).padStart(2, "0");
        const minutes = String(duration.minutes()).padStart(2, "0");
        const seconds = String(duration.seconds()).padStart(2, "0");

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          ended: false
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [votingEndTime]);

  // ⬇️ Only do conditional rendering here, not before useState/useEffect
  if (!votingEndTime) {
    return <span className="text-gray-400">Invalid End Time</span>;
  }

  return (
    <div className="flex items-center space-x-2 text-white text-sm">
      {timeLeft.ended ? (
        <span className="text-red-500 font-semibold">Voting Ended</span>
      ) : (
        <>
          <div>
            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m{" "}
            {timeLeft.seconds}s
          </div>
        </>
      )}
    </div>
  );
}
