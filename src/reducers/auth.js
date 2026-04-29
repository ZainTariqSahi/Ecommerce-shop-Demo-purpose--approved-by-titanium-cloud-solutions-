import {
    AUTH_ACTIVATE_ACOUNT,
    AUTH_CHANGE_PASSWORD,
    AUTH_RESET_STATE,
    AUTH_ERROR,
    AUTH_FORGOT_PASSWORD,
    AUTH_LOADING,
    AUTH_MODAL_LOADING,
    AUTH_PROFILE_PIC,
    AUTH_RESEND_OTP,
    AUTH_RESET_PASSWORD,
    AUTH_SIGNIN,
    AUTH_SIGNUP,
    AUTH_SIGNUP_PHONE,
    AUTH_UPDATE_EMAIL,
    AUTH_UPDATE_PHONE,
    AUTH_USER_NAME,
    AUTH_VERIFY_RESET_OTP,
    RECOVERY_PHRASE,
    AUTH_VERFIY_BEFORE_SIGNIN,
    AUTH_UPDATE_PHONE_VERIFY,
} from '../actions/auth/constant';

const initialState = {
    loading: false,
    modalLoading: false,
    user: { name: 'awais genius' },
    nmonic: null,
    email: null,
    phone: null,
    isOTP: false,
    isResetPassword: false,
    resetOTP: null,
    resetPassSuccess: false,
    error: null,
};

export const Auth = (state = initialState, { type, payload }) => {
    switch (type) {
        case AUTH_LOADING:
            return { ...state, loading: true };

      case AUTH_MODAL_LOADING:
          return { ...state, modalLoading: true };

      case AUTH_SIGNUP:
          return { ...state, loading: false, email: payload };

      case AUTH_SIGNUP_PHONE:
          return { ...state, loading: false, phone: payload };

      case AUTH_ACTIVATE_ACOUNT:
          return { ...state, loading: false, user: payload };

      case RECOVERY_PHRASE:
          return { ...state, loading: false, nmonic: payload };

      case AUTH_SIGNIN:
          return {
              ...state,
              loading: false,
              email: payload?.email,
              phone: payload?.phoneNumber,
          };

      case AUTH_VERFIY_BEFORE_SIGNIN:
          return { ...state, loading: false, user: payload };

      case AUTH_RESEND_OTP:
          return { ...state, modalLoading: false };

      case AUTH_FORGOT_PASSWORD:
          return {
              ...state,
              modalLoading: false,
              email: payload?.email,
              phone: payload?.phoneNumber,
              isOTP: true,
          };

      case AUTH_VERIFY_RESET_OTP:
          return {
              ...state,
              modalLoading: false,
              resetOTP: payload?.resetOTP,
              isOTP: false,
              isResetPassword: true,
          };

      case AUTH_RESET_PASSWORD:
          return {
              ...state,
              resetPassSuccess: true,
              isResetPassword: false,
              modalLoading: false,
          };

      case AUTH_PROFILE_PIC:
            return {
                ...state,
                loading: false,
                user: { data: { ...state.user.data, user: payload } },
            };

      case AUTH_USER_NAME:
            return {
                ...state,
                loading: false,
                user: {
                    data: { user: { ...state.user.data.user, fullName: payload } },
                },
            };

      case AUTH_UPDATE_EMAIL:
            return {
                ...state,
                loading: false,
                modalLoading: false,
                user: {
                    data: { user: { ...state.user.data.user, email: payload } },
                },
            };

        case AUTH_UPDATE_PHONE_VERIFY:
            return { ...state, loading: false };

      case AUTH_UPDATE_PHONE:
            return {
                ...state,
                loading: false,
                modalLoading: false,
                user: {
                    data: { user: { ...state.user.data.user, phoneNumber: payload } },
                },
            };

      case AUTH_CHANGE_PASSWORD:
          return { ...state, loading: false, user: payload };

      case AUTH_RESET_STATE:
          return {
              ...state,
              loading: false,
              nmonic: null,
              email: null,
              phone: null,
              isOTP: false,
              isResetPassword: false,
              resetOTP: null,
              resetPassSuccess: false,
          };

      case AUTH_ERROR:
          return { ...state, loading: false, modalLoading: false, error: payload };
      default:
          return state;
  }
};
