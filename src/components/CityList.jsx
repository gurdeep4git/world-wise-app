import CityItem from './CityItem'
import styles from './CityList.module.css'
import Message from './Message'
import Spinner from './Spinner'

export default function CityList({cities, loading}) {
    if(loading){
        return <Spinner/>
    }

    if(!cities.length) return <Message message="Add your first city from map"/>

    return (
    <div className={styles.cityList}>
        {
            cities.map(city => (<CityItem city={city} key={city.id}/>))
        }
    </div>
  )
}
