"use client";
import FactV1Data from '@/assets/jsonData/fact/FactV1Data.json'
import SingleFactV1, { type FactItem } from './SingleFactV1';

interface DataType {
    sectionClass?: string;
    data?: FactItem[];
}

const FunFactV1 = ({ sectionClass, data }: DataType) => {
    const facts = data ?? FactV1Data;

    return (
        <>
            <div className={`fun-factor-circle-area ${sectionClass ? sectionClass : ""}`}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="fun-fact-circle-lists">
                                {facts.map(fact =>
                                    <SingleFactV1 fact={fact} key={fact.id} />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FunFactV1;
