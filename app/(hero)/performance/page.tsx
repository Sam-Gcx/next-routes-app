import Hero from "@/components/hero"
import performanceSrc from '../../../public/performance.jpg'

function Page() {
    return (
        <Hero imgUrl={performanceSrc} altTxt="Performance" content='Performance!!!' />
    )
}
export default Page