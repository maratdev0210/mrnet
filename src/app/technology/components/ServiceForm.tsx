interface InputProps {
  type: string;
  placeholder?: string;
  name: string;
}

function Input({ type, placeholder, name }: InputProps) {
  return (
    <input
      className="text-[#B0B0B0] w-full h-[52px] pl-5 border-[#00E4F0] border bg-black rounded-[30px]"
      type={type}
      name={name}
      placeholder={placeholder}
    />
  );
}

export function ServiceForm() {
  return (
    <div className="pl-3 pr-3 pt-2 pb-2 xl:pl-10 xl:pr-10 xl:pt-6  border border-[#00E4F0] mt-4 xl:mt-0 h-[649px] xl:h-[493px] rounded-lg flex-5 w-full bg-[linear-gradient(75deg,#000000_45%,#00E4F0_100%)]">
      <p className="text-white uppercase text-[19px] xl:text-xl">
        Услуга доступна <br className="xl:hidden"></br> только для{" "}
        <br className="xl:hidden"></br> юридических лиц
      </p>
      <form className="mt-4">
        <div className="w-full">
          <Input type="text" name="name" placeholder="Ваше имя *" />
        </div>
        <p className="text-white text-[16px] pl-5 mt-4">
          Оставьте ваши контакты
        </p>
        <div className="w-full mt-6 xl:mt-2">
          <Input
            type="text"
            name="phone"
            placeholder="Ваш телефон +7 (___)___-__-__ *"
          />
        </div>
        <div className="w-full mt-4 xl:mt-3">
          <Input type="text" name="nickname" placeholder="Ваш ник в tg" />
        </div>
        <div className="mt-8 flex items-start gap-1">
          <label className="flex items-center gap-2 cursor-pointer relative">
            <input type="checkbox" name="checkbox" className="peer hidden" />

            <span
              className="
                w-4 h-4 bg-black border border-[#00E4F0] relative top-2.5
                peer-checked:after:block
                after:hidden after:absolute after:top-1/2 after:left-1/2
                after:w-2 after:h-2 after:bg-[#00E4F0]
                after:-translate-x-1/2 after:-translate-y-1/2
            "
            ></span>
          </label>
          <div className="flex flex-col gap-8 xl:gap-4">
            <span className="text-[#B0B0B0] text-xs relative left-1">
              Я даю <span className="underline">согласие</span> (активная ссылка
              на согласие, отдельный файл в документах) на обработку моих
              персональных данных в форме обращения на странице сайта.
              Ознакомиться с условиями{" "}
              <span className="underline">
                {" "}
                Политики обработки персональных данных ООО «НЬЮКОМ ДИСТРИБЬЮШН»
              </span>
            </span>
            <span className="text-[#B0B0B0] text-xs">
              * Поля, обязательные для заполнения
            </span>
          </div>
        </div>
        <button type="submit" className="w-full xl:w-[335px] mt-8 xl:mt-6 rounded-[30px] text-black uppercase text-xl h-[52px] bg-[linear-gradient(250deg,#FF4C00_0%,#B38BCE_50%,#00E4F0_100%)]">Начать!</button>
      </form>
    </div>
  );
}
