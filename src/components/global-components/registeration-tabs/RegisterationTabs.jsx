import React, { useContext } from 'react'
import { Context } from '../../../context/Context';
import { ItemTabs } from '../DropdownTabs/ItemTabs';


const RegisterationTabs = () => {
        
    // App Context
    const { t, isLTR, toggleTab, orderState } = useContext(Context);
    // tabs Captions
    const tabsCaptions = [
        {
            id: "login",
            label: t("registerForm.Login"),
            tabState: "login",
        },
        {
            id: "signUp",
            label: t("registerForm.signUp"),
            tabState: "signUp",
        },
    ];

  return (
    <ul
        style={{
            margin: "auto",
            width: "95%",
            direction: isLTR ? 'ltr' : 'rtl'
        }}
        className="flex flex-row justify-around items-center"
    >
        {tabsCaptions.map((caption) => (
            <div
                key={caption.id}
                onClick={() => {
                    if (typeof toggleTab === 'function') toggleTab(caption.tabState);
                }}
                id={`tab-${caption.id}`}
                // className={orderState === caption.tabState ? "tabs active-tabs" : "tabs"}
                style={{
                    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
                }}
            >
                <ItemTabs
                    itemTitle={caption.label}
                    itemClass={orderState === caption.tabState ? "dropdown-tabs dropdown-active-tabs" : "dropdown-tabs"}
                />
            </div>
        ))}
    </ul>
  )
}

export default RegisterationTabs