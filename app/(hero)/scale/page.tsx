import Hero from "@/components/hero"
import scaleSrc from '../../../public/scale.jpg'

function Page() {
  return (
    <Hero imgUrl={scaleSrc} altTxt="Scale" content='Scale!!!'/>
  )
}
export default Page