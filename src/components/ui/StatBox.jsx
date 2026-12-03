function StatBox({title, value}){
    return (
        <div className = "statTileWrapper">
            <span>{title}</span>
            <value>{value}</value>
        </div>
    );
};
export default StatBox;