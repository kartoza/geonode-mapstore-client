import React from 'react';
import PropTypes from 'prop-types';
import { getUserName } from '@js/utils/SearchUtils';
import ALink from '@js/components/ALink';
import Message from "../../../MapStore2/web/client/components/I18N/Message";

function AuthorInfo({ resource, readOnly, formatHref, ...props }) {

    if (props.detailsPanel) {
        return (<>{' '}
          {
            resource.group?.title ? <>
                <Message msgId="gnviewer.resourceOrigin.from"/>{' '}
                <ALink readOnly={readOnly} href={formatHref({
                  query: {
                    'filter{group.name.in}': resource.group?.name
                  }
                })}>{resource.group?.title}</ALink>
                {' '}
              </>
              : null
          }
          <Message msgId="gnviewer.resourceOrigin.by" />{' '}
          <ALink readOnly={readOnly} href={formatHref({
            query: {
                'filter{owner.username.in}': resource.owner?.username
            }
        })}>{resource.owner && getUserName(resource.owner)}</ALink></>);
    }

    return (<p className="card-text gn-card-user" {...props}>
        {resource.owner?.avatar &&
            <img src={resource.owner.avatar} alt={getUserName(resource.owner)} className="gn-card-author-image" />
        }
        <ALink readOnly={readOnly} href={formatHref({
            query: {
                'filter{owner.username.in}': resource.owner?.username
            }
        })}>{resource.owner && getUserName(resource.owner)}</ALink>{' '}
        {
          resource.group?.title ? <>
            <Message msgId="gnviewer.resourceOrigin.from"/>{' '}
            <ALink readOnly={readOnly} href={"/groups/group/" + resource.group?.name + "/"}>
              {resource.group?.title}
            </ALink>
          </> : null
        }
        {resource?.collaborator_groups?.length > 0 && (
            <>
                <span style={{ marginLeft: "3px" }}>with</span>{' '}
                {resource.collaborator_groups.map((group, idx) => (
                    <React.Fragment key={group.name}>
                        {idx > 0 && ', '}
                        <a href={`/groups/group/${group.name}/`}>{group.title || group.name}</a>
                    </React.Fragment>
                ))}
            </>
        )}
    </p>);
}

AuthorInfo.propTypes = {
    resource: PropTypes.object,
    readOnly: PropTypes.bool,
    formatHref: PropTypes.func,
    props: PropTypes.any
};

AuthorInfo.defaultProps = {
    resource: {},
    readOnly: false,
    formatHref: () => '#'
};

export default AuthorInfo;
