import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { statusApproval } from "../../redux/reviews/reviews";
// ** Reactstrap Imports
import { Button, Spinner, Badge } from 'reactstrap'
import { Check } from 'react-feather'

export const Approvel = ({ id, approvel }) => {
    const dispatch = useDispatch();
    const loadingApproval = useSelector((state) => state.reviews.status.loading);
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        if (loadingApproval) {
            setLoader(true);
        } else {
            setLoader(false);
        }
    }, [loadingApproval]);

    // return parseInt(approvel) ? <Badge key={id} className='text-capitalize' color={'light-success'}>Approved</Badge> : <>
    //     <Button.Ripple key={id} disabled={loader} onClick={() => dispatch(statusApproval({id: id, approval: 1}))} className='btn-icon m-1' color='success' size='sm' outline>
    //     {loader ? <Spinner key={id} className='me-25' size='sm' /> : <Check size={16} />}
    //     </Button.Ripple>
    //     </>

    return parseInt(approvel) ? <Badge key={id} className='text-capitalize' color={'light-success'}>Approved</Badge> : loader && id ? <Button.Ripple key={id} disabled={loader} onClick={() => dispatch(statusApproval({id: id, approval: 1}))} className='btn-icon m-1' color='success' size='sm' outline>
                <Spinner key={id} className='me-25' size='sm' />
            </Button.Ripple> : <>
        <Button.Ripple key={id} disabled={loader} onClick={() => dispatch(statusApproval({id: id, approval: 1}))} className='btn-icon m-1' color='success' size='sm' outline>
            <Check size={16} />
        </Button.Ripple>
        </>
}