import { Page } from '@playwright/test';
import HomePage from './home/home-page';

export default class Pages {
    public home: HomePage;
    
    constructor(page: Page) {
        this.home = new HomePage(page);
    }
}