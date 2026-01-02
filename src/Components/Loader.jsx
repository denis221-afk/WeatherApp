import { useLoadding } from "../Hooks/LoadingContext";
export default function Loader() {
  const {loadding} = useLoadding();


  if(loadding) {
    return (
      <div className="modall-loadding">
        <img src="/loadding.gif" alt="loading" />
      </div>
    );
  }

}
