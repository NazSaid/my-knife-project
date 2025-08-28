
import Articles from '../components/Home/Articles'
import Banner from '../components/Home/Banner'
import Bests from '../components/Home/Bests'
import Catalog from '../components/Home/Catalog'
import Discounts from '../components/Home/Discounts'
import New from '../components/Home/New'
import Others from '../components/Home/Others'


function Home() {
  return (
    <>
      <Banner />
      <Catalog />
      <Bests />
      <New />
      <Discounts />
      <Discounts />
      <Articles />
      <Others />
    </>
  )
}

export default Home
