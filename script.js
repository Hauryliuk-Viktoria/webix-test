webix.ui({
  rows: [
    /* ===== ROW 1: HEADER ===== */
    {
      view: "toolbar",
      css: "webix_dark",
      autoheight: true,
      padding: 10,
      cols: [
        { view: "label", label: "My App" },
        {
          view: "button",
          type: "icon",
          icon: "wxi-user",
          autowidth: true,
          label: "Profile",
          css: "profile_btn",
        },
      ],
    },

    /* ===== ROW 2: ОСНОВНОЙ КОНТЕНТ ===== */
    {
      type: "wide",

      cols: [
        /* COLUMN 1: Меню + Connected */
        {
          css: "side-menu",
          rows: [
            /* Меню  */
            {
              view: "list",
              id: "side_menu",
              scroll: false,

              template: "#value#",
              gravity: 1,
              select: true,
              data: [
                { id: "dashboard", value: "Dashboard" },
                { id: "users", value: "Users" },
                { id: "products", value: "Products" },
                { id: "locations", value: "Locations" },
              ],
            },
            /* Connected статус  */
            {
              view: "template",
              template: "✔ Connected",
              css: "connected-status",
              height: 40,
              borderless: true,
            },
          ],
          width: 250,
        },

        /* COLUMN 2: Таблица  */
        {
          view: "datatable",
          id: "film_table",
          autoConfig: true,
          data: small_film_set,
          scrollX: false,
          scrollY: true,
          css: "data-table",
          select: true,
        },

        /* COLUMN 3: Форма  */
        {
          view: "form",
          id: "edit_form",
          width: 350,
          scroll: true,
          css: "edit-form",
          elements: [
            {
              view: "label",
              label: "EDIT FILMS",
              css: "form-title",
            },
            { view: "text", name: "title", label: "Title" },
            { view: "text", name: "year", label: "Year" },
            { view: "text", name: "rating", label: "Rating" },
            { view: "text", name: "votes", label: "Votes" },
            {
              cols: [
                { view: "button", value: "Add new", css: "add-btn" },
                { view: "button", value: "Clear", css: "form-btn" },
              ],
            },
          ],
        },
      ],
      gravity: 1,
    },

    /* ===== ROW 3: ФУТЕР ===== */
    {
      view: "template",
      template:
        'The software is provided by <a href="https://webix.com" target="_blank">https://webix.com</a>. All rights reserved (c)',
      css: "app-footer",
      height: 50,
    },
  ],
});

$$("film_table").attachEvent("onAfterSelect", function (id) {
  var item = this.getItem(id);
  $$("edit_form").setValues(item);
});
