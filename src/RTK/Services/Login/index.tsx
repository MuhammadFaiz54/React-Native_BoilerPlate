import { RTKA_APIS } from "../../BasedRtkQuery";

export const Attendance_Routes = RTKA_APIS.injectEndpoints({
    endpoints: ep => ({
        getAttendance: ep.query<any, any>({
            query: ({ user_id, date }) => ({
                url: `/attendances`,
                params: { user_id, date },
            }),
            providesTags: ["attendance"],
        }),

        checkIn: ep.mutation<any, any>({
            query: (body) => ({
                url: `/attendances/check-in`,
                method: "POST",
                body,
            }),
            invalidatesTags: ["attendance"],
        }),

        checkOut: ep.mutation<any, any>({
            query: (body) => ({
                url: `/attendances/check-out`,
                method: "POST",
                body,
            }),
            invalidatesTags: ["attendance"],
        }),
    }),
    overrideExisting: true,
});

export const {
    useGetAttendanceQuery,
    useCheckInMutation,
    useCheckOutMutation,
} = Attendance_Routes;


