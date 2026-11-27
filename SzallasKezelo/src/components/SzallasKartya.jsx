import './SzallasKartya.css';
export default function SzallasKartya({nev, ar, kedvezmeny, csillag, szabad, ertekeles}) {
    return (
        <div className='kartya'>
            <span className="last-minute">
            {kedvezmeny > 0 ? `Last Minute - ${kedvezmeny}%` : "\u00A0-"}
            </span>
            <h3>{nev}<span>{csillag}</span></h3>
            <p>{ertekeles}</p>
            <p>{ar}</p>
            <p>{szabad}</p>
            <button>Foglalas</button>
        </div>
    );
}