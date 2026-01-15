import PieChart
 from "./PieChart";
export default function Languages({data}){
  const listLanguages = data.map((lang)=>{
    return <PieChart key={lang.title} percent={lang.level} label={lang.title} /> 
  });
  return (
    <div className="row">
        <div className="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-1 classic-animation">
          <h2 className="skills-category">Programming</h2>
        </div>
        <div className="col-xl-11 col-lg-11 col-md-11 col-sm-11 col-11">
          <div className="row">
            {listLanguages}
          </div>
        </div>
      </div>
  );
}