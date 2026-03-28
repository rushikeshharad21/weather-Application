import { create } from "zustand"
import { Api } from "./instance"
import { persist, createJSONStorage } from "zustand/middleware"

const Rk = create(
  persist(
    (set) => ({
      setter: [],
      petter: [],
      error: null,

      format: async (city) => {
        try {
          const gm = await Api.get(
            `/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_API_KEY}`,
            {
              onDownloadProgress: (progress) => {
                if (progress.total) {
                  console.log((progress.loaded / progress.total) * 100)
                }
              },
            }
          )

          set({
            setter: [gm.data],
            error: null
          })
        } catch (error) {
          console.log(error)
          set({ error: "Failed to fetch weather" })
        }
      },

      waiter: async (city) => {
        try {
          const gh = await Api.get(
            `/data/2.5/forecast?q=${city}&appid=${import.meta.env.VITE_API_KEY}`
          )

          set({
            petter: [gh.data],
            error: null
          })
        } catch (error) {
          console.log(error)
          set({ error: "Failed to fetch forecast" })
        }
      },
    }),
    {
      name: "rushi",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
)

export { Rk }