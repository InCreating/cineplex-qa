import Component from './component';

export default class Button extends Component {
    public async click(): Promise<void> {
        await super.click();
    }
}