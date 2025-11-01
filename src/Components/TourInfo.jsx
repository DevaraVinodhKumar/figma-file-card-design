import React from 'react';
import styles from "./tourinfo.module.css"

export const TourInfo = () => {
  return (
    <div className={styles.main}>
        <div className={styles.h3}>
            <h3>Best of Rome In 7 Days Tour</h3>
        </div>
        <div className={styles.info}>
            <p>Our Rome tour serves up Europe's most intoxicating brew of dazzling art, earth-shaking history, and city life with style. On this Rome vacation, your tour guide will resurrect the grandeur of ancient ...</p>
            <a href="" className={styles.read}>Read More</a>
        </div>
        <div>
            <button className={styles.btn}>Not Interested</button>
        </div>
    </div>
  )
}
