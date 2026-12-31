import Accordion from "../ui/Accordion";
import ReviewPanel from "../../features/review/components/ReviewPanel";
export default function TwoColumnLayout() {

    return (
        <>
            <main className=" grid grid-cols-1 gap-6 md:grid-cols-1 lg:grid-cols-3 my-7.5">

                <div className="bundle-maker col-span-1 md:col-span-1 lg:col-span-2">

                    <Accordion />
                </div>

                <div>

                    <ReviewPanel />
                </div>
            </main>
        </>
    )

}