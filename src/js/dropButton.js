((Drupal, once) => {
  Drupal.behaviors.hdbtAdminDropButton = {
    attach: function (context) {
      once('hdbtAdminDropButton', '.dropbutton-multiple:has(.dropbutton--gin)', context).forEach((el) => {
        const update = Drupal.debounce(() => this.updatePositionIfOpen(el), 100);
        window.addEventListener('scroll', update);
        window.addEventListener('resize', update);

        el.querySelector('.dropbutton__toggle').addEventListener('click', () => {
          this.updatePosition(el);
        });
      });
    },

    updatePosition: function (el) {
      const preferredDir = document.documentElement.dir ?? 'ltr';
      const secondaryAction = el.querySelector('.secondary-action');
      const dropMenu = el.querySelector('.dropbutton__items');
      const toggleHeight = el.offsetHeight;

      // To avoid page jumping when user clicks the paragraph dropMenu
      // we have set bottom:0; to the element when it is not open.
      // If both top and bottom are defined to the element when calculating
      // the height, there can be mistakes so we need to remove top
      // property before dropMenu.offsetHeight calculation.
      if (dropMenu.style.top) {
        dropMenu.style.removeProperty('top');
      }

      const dropMenuHeight = dropMenu.offsetHeight;
      const boundingRect = secondaryAction.getBoundingClientRect();
      const spaceBelow = window.innerHeight - boundingRect.bottom;

      dropMenu.style.position = 'fixed';

      // Remove any existing classes.
      el.classList.remove('paragraphs-open--up', 'paragraphs-open--down');

      // Calculate the menu position based on available space and the preferred
      // reading direction.
      const leftAlignStyles = {
        left: `${boundingRect.left}px`,
        right: 'auto',
      };
      const rightAlignStyles = {
        left: 'auto',
        right: `${window.innerWidth - Math.round(boundingRect.right) + 1}px`,
      };

      // The paragraph selection menu opens from the start edge of the button.
      // Other menus open from the end edge, so they stay inside the viewport
      // when the button is near the end of the page.
      if (!el.querySelector('.select-paragraph')) {
        const buttonRect = el.querySelector('.dropbutton').getBoundingClientRect();
        leftAlignStyles.left = `${buttonRect.left}px`;
        rightAlignStyles.right = `${document.documentElement.clientWidth - buttonRect.right}px`;

        Object.assign(dropMenu.style, 'ltr' === preferredDir ? rightAlignStyles : leftAlignStyles);
      } else if ('ltr' === preferredDir) {
        Object.assign(dropMenu.style, leftAlignStyles);
      } else {
        Object.assign(dropMenu.style, rightAlignStyles);
      }

      // Let the element know where the menu is.
      if (spaceBelow >= dropMenuHeight) {
        el.classList.add('paragraphs-open--down');
        dropMenu.style.top = `${boundingRect.bottom}px`;
      } else {
        el.classList.add('paragraphs-open--up');
        dropMenu.style.top = `${boundingRect.top - toggleHeight - dropMenuHeight}px`;
      }
    },

    updatePositionIfOpen: function (el) {
      if (el.classList.contains('open')) {
        this.updatePosition(el);
      }
    },
  };
})(Drupal, once);
