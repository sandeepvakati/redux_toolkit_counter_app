import { useSelector,useDispatch } from "react-redux";
import { increment,decrement,reset } from "./store/Slices/ReduxCounterSlice";
function ReduxCounter(){
    const value = useSelector((state)=>state.ReduxCounter.count)
    const action = useSelector((state)=>state.ReduxCounter.performedAction);
    const dispatch = useDispatch();
    function increaseValue(){
        dispatch(increment("Increased Value"));
    }
    function resetValue(){
        dispatch(reset("Reset Value"));
    }
    function decrementValue(){
        dispatch(decrement("Decreased Value"));
    }
        return(
            <>
                <h1>Redux Counter Component</h1>
                <h1 style={{fontSize:"100px",textAlign:"center"}}>
                    {value}
                </h1>
                <h3 style={{textAlign:"center"}}>
                    performedAction: {action}
                </h3>
                <div style={{display:"flex",justifyContent:"center",gap:"20px"}}>
                <button onClick={()=>increaseValue()}>increment</button>
                <button onClick={()=>resetValue()}>reset</button>
                <button onClick={()=>decrementValue()}>decrement</button>
                </div>
            </>
        )
}
export default ReduxCounter;

