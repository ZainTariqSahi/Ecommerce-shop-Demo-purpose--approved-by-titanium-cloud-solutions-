import ErrorToaster from '../../utils/toaster/ErrorToaster';
import SuccessToaster from '../../utils/toaster/SuccessToaster';
import {
    activateUserServices,
    forgetPasswordServices,
    loginUserServices,
    registerUserMobileServices,
    registerUserServices,
    resendSignUpOTPServices,
    resetPasswordServices,
    resetVerifyOTPSerives,
    updateEmailService,
    updateProfilePicService,
    updateUsernameService,
    getPhraseServices,
    verifyUserloginServices,
    changePhoneService,
    sendVerificationMobileService,
    sendVerificationEmailServices,
    resendResetPasswordOTPServices,
    resendLoginOTPServices

} from '../../services/auth';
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
} from './constant';

export const registerUser = (data, toast, nav) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await registerUserServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_SIGNUP, payload: data?.email });
        SuccessToaster(toast, 'An otp has been sent on your email address');
        nav('/activate');
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const registerUserWithMobile = (data, toast, nav) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await registerUserMobileServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_SIGNUP_PHONE, payload: data?.phoneNumber });
        SuccessToaster(toast, 'An otp has been sent on your mobile number');
        nav('/activate');
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const loginUser = (data, toast, nav) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await loginUserServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_SIGNIN, payload: data });
        SuccessToaster(toast, res.data.message);
        nav('/verifyuser')
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const resendLoginOTP = (data, toast) => async dispatch => {
    try {
        // dispatch({ type: AUTH_MODAL_LOADING });
        const res = await resendLoginOTPServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_RESEND_OTP, payload: res.data });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const verfiybeforelogin = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await verifyUserloginServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_VERFIY_BEFORE_SIGNIN, payload: res.data });
        SuccessToaster(toast, 'login success');
        window.location.href = '/';
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const activateAccount = (data, toast, nav) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await activateUserServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_ACTIVATE_ACOUNT, payload: res.data });
        SuccessToaster(toast, 'Account created successfully');
        nav('/intro');
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.error || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.error || error?.message);
    }
};

export const resendSignUpOTP = (data, toast) => async dispatch => {
    try {
        // dispatch({ type: AUTH_MODAL_LOADING });
        const res = await resendSignUpOTPServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_RESEND_OTP, payload: res.data });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const resendResetPasswordOTP = (data, toast) => async dispatch => {
    try {
        // dispatch({ type: AUTH_MODAL_LOADING });
        const res = await resendResetPasswordOTPServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_RESEND_OTP, payload: res.data });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const forgetPassword = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_MODAL_LOADING });
        const res = await forgetPasswordServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_FORGOT_PASSWORD, payload: data });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const resetVerifyOTP = (data, toast, nav) => async dispatch => {
    try {
        dispatch({ type: AUTH_MODAL_LOADING });
        const res = await resetVerifyOTPSerives(data);
        console.log(res.data);
        dispatch({ type: AUTH_VERIFY_RESET_OTP, payload: data.otpCode });
        SuccessToaster(toast, 'OTP verified');
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const resetPassword = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_MODAL_LOADING });
        const res = await resetPasswordServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_RESET_PASSWORD });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({
            type: AUTH_ERROR,
            payload: error?.response?.data?.message || error?.message,
        });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const getPhrase = (toast, nav) => async (dispatch, getState) => {
    const data = {
        user_id: getState().Auth.user.data.user._id
    }
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await getPhraseServices(data);
        dispatch({ type: RECOVERY_PHRASE, payload: res.data });
        SuccessToaster(toast, 'Recovery Phrase successfully complete');
        nav('/recoveryphrase')
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error.message);
    }
};

export const updateProfilePic = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await updateProfilePicService(data);
        console.log(res.data);
        dispatch({ type: AUTH_PROFILE_PIC, payload: res.data.user });
        SuccessToaster(toast, 'Profile pic uploaded succesfully');
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const updateUsername = (data, toast, fn) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await updateUsernameService(data);
        console.log(res.data);
        dispatch({ type: AUTH_USER_NAME, payload: res.data.fullName });
        SuccessToaster(toast, 'User name updated succesfully');
        fn(false)
        console.log("🚀 ~ file: auth.js ~ line 221 ~ fn", fn)

    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const sendVerificationEmail = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await sendVerificationEmailServices(data);
        console.log(res.data);
        dispatch({ type: AUTH_UPDATE_PHONE_VERIFY, payload: res.data });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const updateEmail = (data, toast, fn) => async dispatch => {
    try {
        dispatch({ type: AUTH_MODAL_LOADING });
        const res = await updateEmailService(data);
        console.log(res.data);
        dispatch({ type: AUTH_UPDATE_EMAIL, payload: res.data.email });
        SuccessToaster(toast, 'Email address updated successfully');
        fn()
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const sendVerificationMobile = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_MODAL_LOADING });
        const res = await sendVerificationMobileService(data);
        console.log(res.data);
        dispatch({ type: AUTH_UPDATE_PHONE_VERIFY });
        SuccessToaster(toast, res.data.message);
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const updatePhone = (data, toast, fn) => async dispatch => {
    try {
        dispatch({ type: AUTH_MODAL_LOADING });
        const res = await changePhoneService(data);
        console.log(res.data);
        dispatch({ type: AUTH_UPDATE_PHONE, payload: res.data.user });
        SuccessToaster(toast, 'Phone number updated successfully');
        fn()
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.error || error?.message);
    }
};

export const changePassword = (data, toast) => async dispatch => {
    try {
        dispatch({ type: AUTH_LOADING });
        const res = await updateEmailService(data);
        console.log(res.data);
        dispatch({ type: AUTH_CHANGE_PASSWORD, payload: res.data });
        SuccessToaster(toast, 'Password changed successfully');
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
        ErrorToaster(toast, error?.response?.data?.message || error?.message);
    }
};

export const resetState = () => async dispatch => {
    try {
        dispatch({ type: AUTH_RESET_STATE });
    } catch (error) {
        dispatch({ type: AUTH_ERROR, payload: error?.message });
    }
};


