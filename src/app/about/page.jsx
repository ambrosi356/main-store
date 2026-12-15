import styles from "./page.module.css";

console.log(styles);
const About = () => {
  return (
    <>
      <main className={styles.mainCont}>
        <img src="/Ultra Hub.png" alt="" className={styles.imageCont} />
        <div className={styles.content}>
          <h1 className={styles.title}>გვერდის შესახებ</h1>
          <div className={styles.textCont}>
            Ultra Hub არის თანამედროვე მაღაზია, რომელიც ერთ სივრცეში აერთიანებს
            ელექტრონიკას, ტანსაცმელსა და საყოფაცხოვრებო ნივთებს. ბრენდის მიზანი
            ყოველდღიური ცხოვრების გამარტივება და პრაქტიკული, ხარისხიანი
            არჩევანის შეთავაზებაა — საიმედო ტექნიკიდან და კომფორტული სამოსიდან
            დაწყებული, სახლის მყუდრო დეტალებითა და სპორტული აქსესუარებით
            დასრულებული. არსებობის განმავლობაში კომპანიამ რამდენიმე მნიშვნელოვან
            მიღწევას მიაღწია: გააფართოვა ასორტიმენტი და გაამარტივა კატალოგის
            მართვა, დანერგა სწრაფი და მოსახერხებელი ციფრული სერვისები,
            ჩამოაყალიბა ერთგული მომხმარებლების ბაზა და დაიმკვიდრა თავი როგორც
            სანდო სივრცემ სეზონური შეთავაზებებითა და ფასდაკლებებით. Ultra Hub
            გამოირჩევა მკაფიო სტრუქტურით, მარტივი ნავიგაციითა და თანამედროვე
            ვიზუალური იერსახით, რაც მას ყოველდღიური შოპინგისთვის კომფორტულ და
            გამორჩეულ ადგილად აქცევს.
          </div>
          <div className={styles.ExtraTextCont}>
            <h2>შეგიძლიათ ესტუმროთ ჩვენს ფილიალებს მოცემულ მისამართებზე</h2>
            <ul>
              <li>თბილისი, აღმაშენებლის გამზირი 123</li>
              <li>ბათუმი, რუსთაველის გამზირი 45</li>
              <li>ქუთაისი, ჭავჭავაძის ქუჩა 67</li>
            </ul>
          </div>
        </div>
      </main>
      <main className={styles.revMainCont}>
        <h1 className={styles.header}>მომხმარებლების პოპულარული კომენტარები</h1>
        <main className={styles.revCont}>
          <div className={styles.revCard}>
            <h3>
              <img src="/User.jpg" alt="" className={styles.revImgCont} />
              ლევან მესიძე
            </h3>
            <p>
              ლეპტოპი და სავარჯიშო აქსესუარები ერთდროულად ავიღე. მომეწონა, რომ
              ტექნიკის მონაცემები გასაგებად წერია და სპორტული ნივთებიც
              ხარისხიანია — ერთი დღის საქმე ერთ მაღაზიაში მოვაგვარე.
            </p>
          </div>
          <div className={styles.revCard}>
            <h3>
              <img
                src="/UserMan icon.jpg"
                alt=""
                className={styles.revImgCont}
              />
              James Cooper
            </h3>
            <p>
              Stopped by for a couple of household items and left with a great
              impression. The store feels organized, checkout is quick, and you
              don’t waste time hunting through cluttered aisles.
            </p>
          </div>
          <div className={styles.revCard}>
            <h3>
              <img
                src="/UserGirl icon.jpg"
                alt=""
                className={styles.revImgCont}
              />
              ნატალია რევიშვილი
            </h3>
            <p>
              ყველაზე ხშირად ფასდაკლებების დროს შევდივარ. ძალიან მომწონს მშვიდი
              ფერები, მარტივი ნავიგაცია და ის, რომ ყოველდღიური სამოსისა და
              სახლის ნივთების შერჩევა თვალს არ ღლის.
            </p>
          </div>
        </main>
      </main>
    </>
  );
};

export default About;
