import { useSelector,useDispatch } from "react-redux";
import { increment,decrement,reset } from "./store/Slices/ReduxCounterSlice";
import "./ReduxCounter.css";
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
            <div className="counter-container">
                <div className="counter-card">
                    <h1 className="component-title">Redux Counter</h1>
                    
                    <div className="counter-display">
                        <span className="counter-value">{value}</span>
                    </div>
                    
                    <div className="action-display">
                        <p className="action-label">Last Action:</p>
                        <p className="action-text">{action || "No action yet"}</p>
                    </div>
                    
                    <div className="button-group">
                        <button className="btn btn-decrement" onClick={()=>decrementValue()}>
                            <span className="btn-symbol">−</span>
                            <span>Decrement</span>
                        </button>
                        <button className="btn btn-reset" onClick={()=>resetValue()}>
                            <span className="btn-symbol">↻</span>
                            <span>Reset</span>
                        </button>
                        <button className="btn btn-increment" onClick={()=>increaseValue()}>
                            <span className="btn-symbol">+</span>
                            <span>Increment</span>
                        </button>
                    </div>
                </div>
            </div>
        )
}
export default ReduxCounter;

