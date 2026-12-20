import styles from "./StatBox.module.css";

function StatBox({title, value}){
    return (
        <div className = {styles.box}>
            <span className={styles.title}>{title}</span>
            <strong className={styles.value}>{value}</strong>
        </div>
    );
};
export default StatBox;