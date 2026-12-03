# filterDate

The function **filterDate** formats dates and times without an external library. It takes a `Date`, a timestamp or an ISO 8601 string (a string without an offset is the local time, also for a date like `2025-03-05`) and returns it in the specified format. An invalid value is returned unchanged. The names of the months and of the days are in the current language of the library (all 11 languages) or in the language of the option `locale`, e.g. `"en"`.

## Import as Function

```js
import { filterDate } from "aloha-vue";
```

## Import as composition API

```js
import { AFiltersAPI } from "aloha-vue";

export default {
  setup() {  
    const {
      filterDate,
    } = AFiltersAPI();
  },
};
```

## Arguments

```js
filterDate(value, { [format="date"] })
```

- **value** (Any): The date or time to be formatted
- **[format="date"]** (String): The display format for the date. Possible values: "date" (date), "datetime" (date and time), "fullDate" (full date and time), "time" (time), "timeWithSeconds" (time with seconds) or a format with the tokens `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`, `dddd`, `MMMM` and so on, e.g. `DD.MM.YYYY`. A text in square brackets stays as it is: `YYYY-MM-DD[T]HH:mm`
- **[locale]** (String): The language of the names of the months and of the days, e.g. `"de"`. Default: the current language of the library.

## Basic usage

```js
filterDate("2014-09-08T08:02:17-05:00");
// 08.09.2014

filterDate("2013-02-08");
// 08.02.2013

filterDate("6 Mar 17 21:22 UT");
// 06.03.2017
```

## format

```js
filterDate("2014-09-08T08:02:17-05:00" { format: "datetime" });
// 08.09.2014 15:02

filterDate("2014-09-08T08:02:17-05:00", { format: "fullDate" });
// Monday, 08. September 2014, 15:02

filterDate("2014-09-08T08:02:17-05:00", { format: "time" });
// 15:02

filterDate("2014-09-08T08:02:17-05:00", { format: "timeWithSeconds" });
// 15:02:17

filterDate("2014-09-08T08:02:17-05:00", { format: "MM.YYYY" });
// 09.2014
```
