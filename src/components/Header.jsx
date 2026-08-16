export default function Header() {
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
  });
  const formatedYear = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div>
      <div className="flex text-center justify-center">
        <h2>
          <span className="font-editorial font-light text-neutral-900 tracking-tight text-5xl">
            Today
          </span>{" "}
          <span className="font-fluid font-extralight italic text-amber-800/60 lowercase mechanical-serif text-6xl">
            {" "}
            {formattedDate}
          </span>
          <span className="font-fluid font-extralight italic text-amber-800/60 lowercase mechanical-serif text-lg">
            {formatedYear}
          </span>
        </h2>
      </div>
    </div>
  );
}
