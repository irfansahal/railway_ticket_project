import { ChevronDown, Search, TrainFront } from "lucide-react"
import { Button } from "@/components/ui/button"

const stations = ["Dhaka", "Chattogram", "Sylhet", "Rajshahi"]
const passengerOptions = [1, 2, 3, 4, 5, 6, 7, 8]

const labelClass =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rail-text"
const inputClass =
  "h-11 w-full rounded-md border border-rail-navy/15 bg-white px-3 text-sm text-rail-navy outline-none transition-colors hover:border-rail-navy/30 focus:border-rail-orange focus:ring-2 focus:ring-rail-orange/20"

function StationSelect({ id, label }: { id: string; label: string }) {
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          required
          defaultValue=""
          className={`${inputClass} appearance-none pr-9`}
        >
          <option value="" disabled>
            Select station
          </option>
          {stations.map((station) => (
            <option key={station} value={station}>
              {station}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-rail-text"
        />
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="bg-rail-gray px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-rail-navy sm:text-5xl">
            Your Journey Starts Here
          </h1>
          <p className="mt-4 text-base text-rail-text sm:text-lg">
            Discover trains, compare schedules, and book your next journey with
            confidence.
          </p>
        </div>

        <form
          action="/find-trains"
          method="get"
          className="mt-8 rounded-lg border border-rail-navy/10 bg-white p-4 shadow-[0_1px_3px_rgba(20,43,69,0.08),0_12px_32px_-16px_rgba(20,43,69,0.16)] sm:mt-10 sm:p-5"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:gap-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-end xl:min-w-0 xl:flex-1">
              <StationSelect id="from" label="From" />

              <div
                aria-hidden="true"
                className="flex h-11 shrink-0 items-center gap-2 md:w-32"
              >
                <span className="h-2.5 w-2.5 rounded-full border-2 border-rail-navy bg-white" />
                <span className="h-px flex-1 bg-rail-navy/30" />
                <TrainFront className="h-3.5 w-3.5 text-rail-orange" />
                <span className="h-px flex-1 bg-rail-navy/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-rail-orange" />
              </div>

              <StationSelect id="to" label="To" />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end md:justify-between xl:min-w-0 xl:flex-1">
              <div className="sm:max-w-xs">
                <label htmlFor="date" className={labelClass}>
                  Journey Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  className={`${inputClass} font-mono [color-scheme:light]`}
                />
              </div>

              <div className="sm:w-40">
                <label htmlFor="passengers" className={labelClass}>
                  Passengers
                </label>
                <div className="relative">
                  <select
                    id="passengers"
                    name="passengers"
                    defaultValue="1"
                    className={`${inputClass} appearance-none pr-9 font-mono`}
                  >
                    {passengerOptions.map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-rail-text"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="h-11 w-full gap-2 bg-rail-orange px-6 font-semibold text-rail-navy hover:brightness-95 sm:w-auto"
              >
                <Search />
                Search Trains
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
