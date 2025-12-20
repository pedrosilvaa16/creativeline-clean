import Counter from "../counter/Counter";

export type FactItem = {
    id: number;
    count: number | string;
    suffix?: string;
    label: string;
    duration: string;
    animation: string;
};

const SingleFactV1 = ({ fact }: { fact: FactItem }) => {
    const { count, suffix, label, duration, animation } = fact;
    const isNumeric = typeof count === "number";

    return (
        <>
            <div className={`fun-fact wow ${animation}`} data-wow-duration={duration}>
                <div className="counter">
                    {isNumeric ? (
                        <>
                            <div className="timer"><Counter end={count} /></div>
                            {suffix ? <div className="operator">{suffix}</div> : null}
                        </>
                    ) : (
                        <div className="timer">{count}</div>
                    )}
                </div>
                <span className="medium">{label}</span>
            </div>
        </>
    );
};

export default SingleFactV1;
