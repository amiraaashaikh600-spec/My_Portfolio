import { SectionWrapper } from '../hoc';
import { BallCanvas } from './canvas';
import { technologies } from '../constants';

const Tech = () => {
  return (
    <div className="w-full flex flex-wrap justify-center gap-12">
      {technologies.map((technology) => (
        <div
          key={technology.name}   
          className="w-28 h-28 "
        >
          <BallCanvas icon={technology.icon} />
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "tech");
