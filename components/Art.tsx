import Image from "next/image";
export function Art({ slug }: { slug: string }) {
  return (
    <div className={"art " + slug} aria-hidden="true">
      {slug === "brisa" && (
        <Image src="/brisa.webp" width={880} height={878} alt="" />
      )}
      {slug === "overlayed" && (
        <div className="layers">
          <i />
          <i />
          <i>
            <svg
              width="42%"
              viewBox="0 0 80 80"
              fill="none"
              stroke="white"
              strokeWidth="5"
            >
              <rect x="11" y="11" rx="9" width="58" height="58" />
              <path d="M25 27h30M25 40h18" />
            </svg>
          </i>
        </div>
      )}
      {slug === "nucleo" && <div className="orb" />}
      {slug === "systech" && (
        <div className="ticket">
          <b>Systech Studio</b>
          <hr />
          Servicios <span>$250</span>
          <br />
          Productos <span>$220</span>
          <br />
          Propina <span>$50</span>
          <hr />
          <strong>
            Total <span>$520</span>
          </strong>
          <div />
        </div>
      )}
    </div>
  );
}
