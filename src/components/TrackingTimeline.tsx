import { CheckCircle, Circle, Clock } from "lucide-react";

interface TrackingEvent {
  id: string;
  label: string;
  location: string;
  completed: boolean;
  createdAt: string;
}

interface Props {
  events: TrackingEvent[];
}

export default function TrackingTimeline({ events }: Props) {
  return (
    <div className="space-y-0">
      {events.map((event, i) => {
        const isLast = i === events.length - 1;
        return (
          <div key={event.id} className="flex gap-4">
            {/* Icon + line */}
            <div className="flex flex-col items-center">
              <div className="flex-shrink-0 mt-1">
                {event.completed ? (
                  <CheckCircle className="w-6 h-6 text-[#00c853]" />
                ) : (
                  <Circle className="w-6 h-6 text-[#6b7fa3]" />
                )}
              </div>
              {!isLast && (
                <div
                  className={`w-px flex-1 mt-1 mb-1 ${
                    event.completed ? "bg-[#00c853]/40" : "bg-white/10"
                  }`}
                  style={{ minHeight: "2rem" }}
                />
              )}
            </div>

            {/* Content */}
            <div className={`pb-6 ${isLast ? "pb-0" : ""}`}>
              <p
                className={`font-semibold text-sm ${
                  event.completed ? "text-[#f0f4ff]" : "text-[#6b7fa3]"
                }`}
              >
                {event.label}
              </p>
              <p className="text-xs text-[#6b7fa3] mt-0.5 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {event.location}
              </p>
              {event.completed && (
                <p className="text-xs text-[#00c853] mt-0.5">
                  {new Date(event.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
