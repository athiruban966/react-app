export const General=()=>{
const arr=[1,2,3,4,5,]

const twomultiple =arr.map((value) => value * 2)

    return(
        <div>GeneralDashboard 
            {
                arr.map((val) =>(
                    <div>{val}</div>
                ))
            }
        </div>
    )
}