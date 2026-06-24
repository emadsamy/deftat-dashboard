// ** React Imports
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { switchAttribute } from "../../redux/attributes/index";

// ** Reactstrap Imports
import { Input } from "reactstrap";

const SwitchOff = ({ id, status, handleUpdateModal }) => {
  // ** State
  const dispatch = useDispatch();
  const [switchVal, setSwitchVal] = useState(status === 1);

  async function switchStatus(statusVal) {
    setSwitchVal(statusVal);
    await dispatch(
      switchAttribute({
        dataId: id,
        isActive: statusVal,
      })
    );
  }

  useEffect(() => {
    switchAttribute(status === 1);
  }, [handleUpdateModal]);

  return (
    <div className="d-flex flex-column">
      <div className="form-switch form-check-success">
        <Input
          onClick={() => switchStatus(!switchVal)}
          type="switch"
          id={`switch-success${id}`}
          name="success"
        />
      </div>
    </div>
  );
};

export default SwitchOff;
