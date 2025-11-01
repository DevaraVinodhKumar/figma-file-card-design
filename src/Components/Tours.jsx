import React from 'react'
import { TourInfo } from './TourInfo';
import styles from "./tours.module.css";

export const Tours = () => {
  return (
    <div className={styles.tour}>
        <div className={styles.rela}>
            <img src="http://thewowstyle.com/wp-content/uploads/2015/01/nature-images..jpg" alt="" className={styles.image}/>
            <div  className={styles.p}>
                <h3>$2,095</h3>
            </div>
            <TourInfo/>
        </div>
        
    </div>
  )
}
