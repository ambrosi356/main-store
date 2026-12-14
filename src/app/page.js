"use client";
import React from "react";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
  
export default function Home() {
  const name = null;
  const isLoaded = false;

  const headerVisible = true;
  const router = useRouter();

  return (
    <>
      {/* <Header>ჰედერს შვილობილად გადაეცა ეს ტექსტი!</Header> */}
      <main className={styles.BaseProductListCont}>
        <header className={styles.headerCont}>
        <h1 className={styles.headerTitle}>Ultra Hub</h1>
        <h3>საუკეთესო პროდუქტები საუკეთესო მომავლისთვის</h3>
        </header>
       
        <div className={styles.BaseProductCardsCont}>
              <div className={styles.BaseProductCard}
              onClick={() => router.push(`/products/${2}`)}
              >
              <img src="https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp" 
              alt="Fake Store API"
              className={styles.apiImage} />
              <h3 className={styles.infoCont}>ლეპტოპი MacBook Air M3</h3>
              <p className={styles.infoCont}>13.6-inch Retina Display, Apple M3 Chip, 8GB RAM, 256GB SSD</p>
              <span className={styles.infoCont}>ძველი ფასი-₾ 4,500</span>
              <span className={styles.infoCont}>ახალი ფასი-₾ 3,500</span>
              </div>
              <div className={styles.BaseProductCard}
              onClick={() => router.push(`/products/${30}`)}
              >
              <img src="https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp" 
              alt="Fake Store API"
              className={styles.apiImage} />
              <h3 className={styles.infoCont}>მამაკაცის სელის პერანგი</h3>
              <p className={styles.infoCont}>გრილი და კომფორტული გრძელმკლავიანი პერანგი ზაფხულის სეზონისთვის.</p>
              <span className={styles.infoCont}>ძველი ფასი-₾ 25</span>
              <span className={styles.infoCont}>ახალი ფასი-₾ 20</span>
              </div>
              <div className={styles.BaseProductCard}
              onClick={() => router.push(`/products/${92}`)}
              >
              <img src="https://cdn.dummyjson.com/product-images/sports-accessories/basketball/thumbnail.webp"
              alt="Fake Store API"
              className={styles.apiImage} />
              <h3 className={styles.infoCont}>კალათბურთის ბურთი Spalding NBA</h3>
              <p className={styles.infoCont}>კომპოზიტური ტყავის ზედაპირი დარბაზისა და ქუჩის მოედნებისთვის.</p>
              <span className={styles.infoCont}>ძველი ფასი-₾ 150</span>
              <span className={styles.infoCont}>ახალი ფასი-₾ 120</span>
              </div>
        </div>
      </main>
      <main className={styles.textCont}>
        <h1>როგორ ყოველთვის ფასდაკლებებით დახუნძლული</h1>
        <p>გთხოვთ გადახვიდეთ ბმულზე რათა იხილოთ უამრავი სხვადასხვა არჩევანი</p>
        <a href="/products" className={styles.linkBtn}>გადახედე პროდუქტებს</a>
        <p>გთხოვთ გადახვიდეთ ბმულზე რათა დარწმუნდეთ ჩვენი კომპანიის სანდოობის შესახებ</p>
        <a href="/about" className={styles.linkBtn}>გადახედე ჩვენს შესახებ</a>
      </main>
       
    </>
  );
}
