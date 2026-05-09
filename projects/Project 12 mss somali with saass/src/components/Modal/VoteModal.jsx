import React from "react";
import style from "./vote.module.scss";
import Modal from "react-modal";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { handleModal } from "../../Features/Modal/ModalSlice";
import { increaseVote } from "../../Features/Modal/Competitors/CompetitorsSlice";
import { decreaseVote } from "../../Features/Modal/Competitors/CompetitorsSlice";
import { addVoteCompetitor } from "../../Features/Modal/Competitors/CompetitorsSlice";
import { resetState } from "../../Features/Modal/Competitors/CompetitorsSlice";

const VoteModal = () => {
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
    },
  };

  // useselect waxaa loo isticmalaa in data lagu accessgareeeyo
  let dispatch = useDispatch();

  Modal.setAppElement("#root");

  // useSelector waxaa loo isticmalaa in data lagu accessgareeyo
  const { isOpen } = useSelector((store) => store.modal);
  const { currentCompetitor, voteCount } = useSelector(
    (store) => store.competitor,
  );
  // const {currentCompetitor} = useSelector((store) => store.competitor);
  // console.log(isOpen)
  // console.log(currentCompetitor)

  // close modal
  let closeModal = () => {
    dispatch(handleModal(currentCompetitor.Id));
  };

  const backgroundStyle = {
    width: "100%",
    height: "500px",
    background: `linear-gradient(0deg,#29ae65b2,rgba(0,0,0,0) 60%,rgba(0,0,0,0)),url(${currentCompetitor?.Photo})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    borderBottomRightRadius: "10px",
  };

  let hadnleSubmit = (e) => {
    e.preventDefault();
    dispatch(addVoteCompetitor(currentCompetitor.Id));
    dispatch(resetState());
    closeModal();
  };

  return (
    <>
      <div>
        {/* <button onClick={()=> dispatch( handleModal())}>Open Modal</button> */}
        <Modal
          isOpen={isOpen}
          // waxaa loo isticmalaa  in lagu xero modalka
          // Markaad gujiso meel ka baxsan modal-ka (overlay) modalka wuu xeraya
          onRequestClose={closeModal}
          style={customStyles}
          className={style.modal}
          overlayClassName={style.overlay}
        >
          <div className={style.modal_container}>
            <div className={style.competitor_info}>
              {/* photo */}
              <div style={backgroundStyle}></div>
              <div className={style.bio}>
                <div className={style.divider}>
                  <label>Name</label>
                  <span>{`${currentCompetitor?.FirstName} ${currentCompetitor?.LastName}`}</span>
                </div>
                <div className={style.divider}>
                  <label>State</label>
                  <span>Miss {currentCompetitor?.RepresentingState}</span>
                </div>
                <div className={style.divider}>
                  <label>Backround</label>
                  <span>
                    {currentCompetitor && currentCompetitor.PersonalBackground}
                  </span>
                </div>
                <div className={style.divider}>
                  <label>Employmentor School</label>
                  <span>{currentCompetitor?.EmploymentorSchool}</span>
                </div>
              </div>
            </div>
            <div className={style.vote_container}>
              <div className={style.vote_count}>
                <span>Purchase Votes</span>
                {/* decreaseVote  */}
                <div className={style.vote_controls}>
                  <div onClick={() => dispatch(decreaseVote())}>
                    <button>
                      <AiOutlineMinus className={style.icon} />
                    </button>
                  </div>
                  {/* voteCount  */}
                  <span>{voteCount}</span>
                  {/* increaseVote  */}
                  <div onClick={() => dispatch(increaseVote())}>
                    <button>
                      <AiOutlinePlus className={style.icon} />
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={hadnleSubmit}>
                <span>Pay with Evc , Sahal or Zaad</span>
                <input
                  placeholder="enter your phone number start with"
                  type="number"
                  className={style.form_control}
                />
                <button type="submit">Vote Now</button>
              </form>
            </div>
          </div>
        </Modal>
      </div>
      <p></p>
    </>
  );
};

export default VoteModal;
