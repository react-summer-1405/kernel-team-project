export const myProfileSteps = (navigate) => [
  {
    selector: ".my-profile-info-page",
    content:
      "در این صفحه شما میتونید اطلاعات مربوط به حساب کاربریتون و اطلاعات شخصیتون رو مشاهده یا تکمیل کنید.",
  },
  {
    selector: ".panel-profile-pic",
    content:
      "از اینجا شما میتونید عکسی که برای حساب کاربریتون انتخاب کردید رو ببینید.",
  },
  {
    selector: ".navigate-to-add-picture-to-profile",
    content:
      "در صورتی که عکسی برای حساب کاربریتون نه انتخاب و نه حتی آپلود کردید میتونید با کلیک روی این دکمه به صفحه ای که مربوط به آپلود عکس برای حسابتونه برید.",
  },
  {
    selector: ".panel-my-important-info",
    content: "اینجا اطلاعات مهم مربوط به حساب کاربریتون نمایش داده میشه",
  },
  {
    selector: ".panel-profile-navigates",
    content:
      "اینها لینک هایی هستن برای جابجایی شما بین پخش های مختلف این صفحه. هرچند که با تکمیل اطلاعات هر بخش شما بصورت خودکار به بخش بعدی منتقل میشید.",
  },
  {
    selector: ".panel-my-edit-profile",
    content:
      "این لینک مربوط به همین بخشیه که توش هستیم و همونطور که میبینید فیلد هایی وجود دارن که شما با پر کردنشون به بخش های بیشتری از سایت میتونید دسترسی داشته اشید",
    action: () => {
      navigate("/panel/profile/editProfile");
    },
  },
  {
    selector: ".panel-my-edit-pic",
    content:
      "با کلیک روی این لینک شما وارد بخش آپلود و انتخاب عکس برای حساب کاربریتون میشید و همینطور عکس ها قابل حذف کردن هم هستن",
    action: () => {
      navigate("/panel/profile/profilePicture");
    },
  },
  {
    selector: ".panel-profile-process-in-edit",
    content:
      "ما اینجا هم این نمودار که توی صفحه داشبورد داشتیم رو دوباره داریم تا شما بتونید هر لحظه از مقدار پیشرویتون توی تکمیل اطلاعات حسابتون مطلع بشید.",
    action: () => {
      navigate("/panel/profile/editProfile");
    },
  },
];

export const myProfileStepsComplete = (navigate) => [
  {
    selector: ".my-profile-info-page",
    content:
      "در این صفحه شما میتونید اطلاعات مربوط به حساب کاربریتون و اطلاعات شخصیتون رو مشاهده یا تکمیل کنید.",
  },
  {
    selector: ".panel-profile-pic",
    content:
      "از اینجا شما میتونید عکسی که برای حساب کاربریتون انتخاب کردید رو ببینید.",
  },
  {
    selector: ".navigate-to-add-picture-to-profile",
    content:
      "در صورتی که عکسی برای حساب کاربریتون نه انتخاب و نه حتی آپلود کردید میتونید با کلیک روی این دکمه به صفحه ای که مربوط به آپلود عکس برای حسابتونه برید.",
  },
  {
    selector: ".panel-my-important-info",
    content: "اینجا اطلاعات مهم مربوط به حساب کاربریتون نمایش داده میشه",
  },
  {
    selector: ".panel-profile-navigates",
    content:
      "اینها لینک هایی هستن برای جابجایی شما بین پخش های مختلف این صفحه. هرچند که با تکمیل اطلاعات هر بخش شما بصورت خودکار به بخش بعدی منتقل میشید.",
  },
  {
    selector: ".panel-my-edit-profile",
    content:
      "این لینک مربوط به همین بخشیه که توش هستیم و همونطور که میبینید فیلد هایی وجود دارن که شما با پر کردنشون به بخش های بیشتری از سایت میتونید دسترسی داشته اشید",
    action: () => {
      navigate("/panel/profile/editProfile");
    },
  },
  {
    selector: ".panel-my-edit-pic",
    content:
      "با کلیک روی این لینک شما وارد بخش آپلود و انتخاب عکس برای حساب کاربریتون میشید و همینطور عکس ها قابل حذف کردن هم هستن",
    action: () => {
      navigate("/panel/profile/profilePicture");
    },
  },
  {
    selector: ".panel-my-edit-loc",
    content:
      "بعد از کلیک کردن روی این لینک شما وارد بخش موقعیت مکانی میشید جایی که در اون شما میتونید با کلیک روی دکمه یی که در انتهای نقشه شمت راست وجود داره موفیعت مکانی فعلیتون رو پیدا کرده و وارد کنید. (امکان انتخاب موقعیت مکانی بصورت دستی هم وجود داره)",
    action: () => {
      navigate("/panel/profile/profileLocation");
    },
  },
  {
    selector: ".panel-my-edit-links",
    content:
      "و در آخرین بخش از تکمیل اطلاعات حساب کاربریتون شما باید لینک حساب تلگرام و لینکدین خودتون رو وارد کنید فقط در جریان باشید که آدرس باید با (https://) شروع بشه",
    action: () => {
      navigate("/panel/profile/profileLinks");
    },
  },
  {
    selector: ".panel-profile-process-in-edit",
    content:
      "ما اینجا هم این نمودار که توی صفحه داشبورد داشتیم رو دوباره داریم تا شما بتونید هر لحظه از مقدار پیشرویتون توی تکمیل اطلاعات حسابتون مطلع بشید.",
    action: () => {
      navigate("/panel/profile/editProfile");
    },
  },
];