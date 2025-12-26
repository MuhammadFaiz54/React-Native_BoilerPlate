import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔹 Import ALL your slices
import LoginSlice from "../Slices/index";
// import SignUpSlice from "../Slice/SignUpSlice";
// import GetUserIdSlice from "../Slice/GetUserIdSlice";
// import TimeCheckInSlice from "../Slice/TimeCheckInSlice";
// import GetBreakIdSlice from "../Slice/GetBreakIdSlice";
// import BreakCounterSlice from "../Slice/BreakCounterSlice";
// import VideoStopSlice from "../Slice/VideoStopSlice";
// import AttendanceApiSlice from "../Slice/AttendanceApiSlice";

// 🔹 RTK Query API
import { RTKA_APIS } from "../BasedRtkQuery";

// -----------------------------------------------------------
// 1️⃣ ROOT REDUCER
// -----------------------------------------------------------
const rootReducer = combineReducers({
  users: LoginSlice,
  // postApis: SignUpSlice,
  // userId: GetUserIdSlice,
  // TimeCheckIn: TimeCheckInSlice,
  // breakId: GetBreakIdSlice,
  // timer: BreakCounterSlice,
  // videoStop: VideoStopSlice,
  // attendanceData: AttendanceApiSlice,
  [RTKA_APIS.reducerPath]: RTKA_APIS.reducer,
});

// -----------------------------------------------------------
// 2️⃣ PERSIST CONFIG  (Only these keys will be saved)
// -----------------------------------------------------------
const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: [
    "users",
    // "postApis",
    // "userId",
    // "TimeCheckIn",
    // "breakId",
    // "timer",
    // "attendanceData",
  ],
};

// -----------------------------------------------------------
// 3️⃣ WRAP ROOT REDUCER WITH persistReducer
// -----------------------------------------------------------
const persistedReducer = persistReducer(persistConfig, rootReducer);

// -----------------------------------------------------------
// 4️⃣ CREATE STORE
// -----------------------------------------------------------
const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(RTKA_APIS.middleware),
});

// -----------------------------------------------------------
// 5️⃣ EXPORT
// -----------------------------------------------------------
export const persistor = persistStore(store);
export default store;